( function ( blocks, element, components, blockEditor, serverSideRender, i18n ) {
	var el = element.createElement;
	var useEffect = element.useEffect;
	var useRef = element.useRef;
	var InspectorControls = blockEditor.InspectorControls;
	var PanelBody = components.PanelBody;
	var Placeholder = components.Placeholder;
	var Spinner = components.Spinner;
	var TextControl = components.TextControl;
	var ToggleControl = components.ToggleControl;
	var SelectControl = components.SelectControl;
	var ServerSideRender = serverSideRender;
	var __ = i18n.__;
	var settings = window.fieldObservationShowcase || {};
	var defaultProjectId = settings.defaultProjectId || 0;
	var defaultProjectSlug = settings.defaultProjectSlug || '';
	var defaultPerPage = settings.defaultPerPage || 100;
	var maxPerPage = settings.maxPerPage || 200;
	var openLinksInNewTab = settings.openLinksInNewTab !== false;

	function AppearancePanel( props ) {
		return el(
			PanelBody,
			{ title: __( 'Appearance', 'field-observation-showcase' ), initialOpen: false },
			el( SelectControl, {
				label: __( 'Colors', 'field-observation-showcase' ),
				value: props.attributes.colorMode,
				options: [
					{ label: __( 'Plugin defaults', 'field-observation-showcase' ), value: 'default' },
					{ label: __( 'Match theme', 'field-observation-showcase' ), value: 'theme' }
				],
				onChange: function ( value ) {
					props.setAttributes( { colorMode: value } );
				}
			} )
		);
	}

	function StatsColorsPanel( props ) {
		var palette = blockEditor.useSettings ? blockEditor.useSettings( 'color.palette' )[ 0 ] : undefined;
		var fields = [
			[ 'statsPageBackground', __( 'Showing on this page background', 'field-observation-showcase' ) ],
			[ 'statsSourceBackground', __( 'All-time source background', 'field-observation-showcase' ) ],
			[ 'statsTextColor', __( 'Stats headings and labels', 'field-observation-showcase' ) ],
			[ 'statsAccentColor', __( 'Stats numbers and project link', 'field-observation-showcase' ) ]
		];

		if ( Array.isArray( palette ) ) {
			palette = palette.filter( function ( preset ) {
				return /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test( preset.color );
			} );
		}

		return el(
			PanelBody,
			{ title: __( 'Statistics colors', 'field-observation-showcase' ), initialOpen: false },
			fields.map( function ( field ) {
				return el(
					'fieldset',
					{ key: field[ 0 ] },
					el( 'legend', {}, field[ 1 ] ),
					el( components.ColorPalette, {
						'aria-label': field[ 1 ],
						colors: palette,
						value: props.attributes[ field[ 0 ] ] || undefined,
						clearable: true,
						onChange: function ( value ) {
							var attributes = {};
							attributes[ field[ 0 ] ] = value || '';
							props.setAttributes( attributes );
						}
					} )
				);
			} )
		);
	}

	function initPreviewMaps( root ) {
		if ( window.fieldObservationShowcaseInitMaps ) {
			window.fieldObservationShowcaseInitMaps( root );
		}
	}

	function initPreviewCarousel( carousel ) {
		var rail = carousel.querySelector( '.field-observation-showcase-map__thumbs' );
		var previous = carousel.querySelector( '.field-observation-showcase-map__nav--prev' );
		var next = carousel.querySelector( '.field-observation-showcase-map__nav--next' );
		var frame = carousel.ownerDocument.defaultView;
		var resizeObserver;

		if ( ! rail || ! previous || ! next || ! frame ) {
			return;
		}

		function updateButtons() {
			var maxScroll = Math.max( 0, rail.scrollWidth - rail.clientWidth );
			var offset = Math.abs( rail.scrollLeft );

			previous.disabled = offset <= 2;
			next.disabled = offset >= maxScroll - 2;
		}

		function scrollByPage( direction ) {
			var sign = frame.getComputedStyle( rail ).direction === 'rtl' ? -1 : 1;
			var reduceMotion = frame.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

			rail.scrollBy( {
				left: direction * sign * Math.max( 120, rail.clientWidth - 48 ),
				behavior: reduceMotion ? 'instant' : 'smooth'
			} );
		}

		function scrollPrevious() {
			scrollByPage( -1 );
		}

		function scrollNext() {
			scrollByPage( 1 );
		}

		previous.addEventListener( 'click', scrollPrevious );
		next.addEventListener( 'click', scrollNext );
		rail.addEventListener( 'scroll', updateButtons, { passive: true } );
		frame.addEventListener( 'resize', updateButtons );
		if ( frame.ResizeObserver ) {
			resizeObserver = new frame.ResizeObserver( updateButtons );
			resizeObserver.observe( rail );
		}
		updateButtons();

		return function () {
			previous.removeEventListener( 'click', scrollPrevious );
			next.removeEventListener( 'click', scrollNext );
			rail.removeEventListener( 'scroll', updateButtons );
			frame.removeEventListener( 'resize', updateButtons );
			if ( resizeObserver ) {
				resizeObserver.disconnect();
			}
		};
	}

	function MapServerSidePreview( props ) {
		var ref = useRef();

		useEffect( function () {
			var observer;
			var timeout;
			var carousel;
			var cleanupCarousel;
			var root = ref.current;

			if ( ! root ) {
				return;
			}

			function initPreview() {
				var currentCarousel = root.querySelector( '.field-observation-showcase-map__carousel' );

				initPreviewMaps( root );
				// ServerSideRender replaces the preview HTML without hydrating its directives.
				if ( currentCarousel !== carousel || ( currentCarousel && ! cleanupCarousel ) ) {
					if ( cleanupCarousel ) {
						cleanupCarousel();
					}
					carousel = currentCarousel;
					cleanupCarousel = carousel ? initPreviewCarousel( carousel ) : undefined;
				}
			}

			initPreview();
			timeout = setTimeout( initPreview, 250 );

			if ( window.MutationObserver ) {
				observer = new window.MutationObserver( initPreview );
				observer.observe( root, {
					childList: true,
					subtree: true
				} );
			}

			return function () {
				clearTimeout( timeout );
				if ( observer ) {
					observer.disconnect();
				}
				if ( cleanupCarousel ) {
					cleanupCarousel();
				}
			};
		}, [ JSON.stringify( props.attributes ) ] );

		return el(
			'div',
			{ ref: ref },
			el( ServerSideRender, props )
		);
	}

	blocks.registerBlockType( 'field-observation-showcase/observations', {
		title: __( 'iNaturalist Observations', 'field-observation-showcase' ),
		icon: 'visibility',
		category: 'widgets',
		attributes: {
			projectId: {
				type: 'number',
				default: defaultProjectId
			},
			projectSlug: {
				type: 'string',
				default: defaultProjectSlug
			},
			placeId: {
				type: 'number',
				default: 0
			},
			userId: {
				type: 'string',
				default: ''
			},
			perPage: {
				type: 'number',
				default: defaultPerPage
			},
			statsPageBackground: { type: 'string', default: '' },
			statsSourceBackground: { type: 'string', default: '' },
			statsTextColor: { type: 'string', default: '' },
			statsAccentColor: { type: 'string', default: '' },
			openLinksInNewTab: {
				type: 'boolean',
				default: openLinksInNewTab
			},
			colorMode: {
				type: 'string',
				enum: [ 'default', 'theme' ],
				default: 'default'
			}
		},
		edit: function ( props ) {
			var attributes = props.attributes;

			return el(
				'div',
				{},
				el(
					InspectorControls,
					{},
					el( AppearancePanel, props ),
					el( StatsColorsPanel, props ),
					el(
						PanelBody,
						{ title: __( 'iNaturalist Source', 'field-observation-showcase' ) },
						el( TextControl, {
							label: __( 'Project slug', 'field-observation-showcase' ),
							value: attributes.projectSlug,
							onChange: function ( value ) {
								props.setAttributes( { projectSlug: value } );
							}
						} ),
						el( TextControl, {
							label: __( 'Project ID fallback', 'field-observation-showcase' ),
							type: 'number',
							value: attributes.projectId,
							onChange: function ( value ) {
								props.setAttributes( { projectId: parseInt( value, 10 ) || 0 } );
							}
						} ),
						el( TextControl, {
							label: __( 'Place ID', 'field-observation-showcase' ),
							type: 'number',
							value: attributes.placeId,
							onChange: function ( value ) {
								props.setAttributes( { placeId: parseInt( value, 10 ) || 0 } );
							}
						} ),
						el( TextControl, {
							label: __( 'User ID or login', 'field-observation-showcase' ),
							value: attributes.userId,
							onChange: function ( value ) {
								props.setAttributes( { userId: value } );
							}
						} ),
						el( TextControl, {
							label: __( 'Observations per page', 'field-observation-showcase' ),
							type: 'number',
							value: attributes.perPage,
							onChange: function ( value ) {
								var count = parseInt( value, 10 ) || defaultPerPage;
								props.setAttributes( { perPage: Math.min( Math.max( count, 1 ), maxPerPage ) } );
							}
						} ),
						el( ToggleControl, {
							label: __( 'Open iNaturalist links in a new tab', 'field-observation-showcase' ),
							checked: attributes.openLinksInNewTab,
							onChange: function ( value ) {
								props.setAttributes( { openLinksInNewTab: value } );
							}
						} )
					)
				),
				el( ServerSideRender, {
					block: 'field-observation-showcase/observations',
					attributes: attributes,
					LoadingResponsePlaceholder: function () {
						return el(
							Placeholder,
							{ label: __( 'iNaturalist Observations', 'field-observation-showcase' ) },
							el( Spinner ),
							el( 'span', {}, __( 'Loading observations...', 'field-observation-showcase' ) )
						);
					},
					ErrorResponsePlaceholder: function () {
						return el(
							Placeholder,
							{ label: __( 'iNaturalist Observations', 'field-observation-showcase' ) },
							el( 'span', {}, __( 'Unable to preview observations. Check the source settings and try again.', 'field-observation-showcase' ) )
						);
					}
				} )
			);
		},
		save: function () {
			return null;
		}
	} );

	blocks.registerBlockType( 'field-observation-showcase/observations-map', {
		title: __( 'iNaturalist Observations Map', 'field-observation-showcase' ),
		icon: 'location-alt',
		category: 'widgets',
		attributes: {
			projectId: {
				type: 'number',
				default: defaultProjectId
			},
			projectSlug: {
				type: 'string',
				default: defaultProjectSlug
			},
			placeId: {
				type: 'number',
				default: 0
			},
			userId: {
				type: 'string',
				default: ''
			},
			perPage: {
				type: 'number',
				default: 200
			},
			openLinksInNewTab: {
				type: 'boolean',
				default: openLinksInNewTab
			},
			colorMode: {
				type: 'string',
				enum: [ 'default', 'theme' ],
				default: 'default'
			}
		},
		edit: function ( props ) {
			var attributes = props.attributes;

			return el(
				'div',
				{},
				el(
					InspectorControls,
					{},
					el( AppearancePanel, props ),
					el(
						PanelBody,
						{ title: __( 'iNaturalist Map Source', 'field-observation-showcase' ) },
						el( TextControl, {
							label: __( 'Project slug', 'field-observation-showcase' ),
							value: attributes.projectSlug,
							onChange: function ( value ) {
								props.setAttributes( { projectSlug: value } );
							}
						} ),
						el( TextControl, {
							label: __( 'Project ID fallback', 'field-observation-showcase' ),
							type: 'number',
							value: attributes.projectId,
							onChange: function ( value ) {
								props.setAttributes( { projectId: parseInt( value, 10 ) || 0 } );
							}
						} ),
						el( TextControl, {
							label: __( 'Place ID', 'field-observation-showcase' ),
							type: 'number',
							value: attributes.placeId,
							onChange: function ( value ) {
								props.setAttributes( { placeId: parseInt( value, 10 ) || 0 } );
							}
						} ),
						el( TextControl, {
							label: __( 'User ID or login', 'field-observation-showcase' ),
							value: attributes.userId,
							onChange: function ( value ) {
								props.setAttributes( { userId: value } );
							}
						} ),
						el( TextControl, {
							label: __( 'Mapped observations', 'field-observation-showcase' ),
							type: 'number',
							value: attributes.perPage,
							onChange: function ( value ) {
								var count = parseInt( value, 10 ) || 200;
								props.setAttributes( { perPage: Math.min( Math.max( count, 1 ), maxPerPage ) } );
							}
						} ),
						el( ToggleControl, {
							label: __( 'Open iNaturalist links in a new tab', 'field-observation-showcase' ),
							checked: attributes.openLinksInNewTab,
							onChange: function ( value ) {
								props.setAttributes( { openLinksInNewTab: value } );
							}
						} )
					)
				),
				el( MapServerSidePreview, {
					block: 'field-observation-showcase/observations-map',
					attributes: attributes,
					LoadingResponsePlaceholder: function () {
						return el(
							Placeholder,
							{ label: __( 'iNaturalist Observations Map', 'field-observation-showcase' ) },
							el( Spinner ),
							el( 'span', {}, __( 'Loading observation map...', 'field-observation-showcase' ) )
						);
					},
					ErrorResponsePlaceholder: function () {
						return el(
							Placeholder,
							{ label: __( 'iNaturalist Observations Map', 'field-observation-showcase' ) },
							el( 'span', {}, __( 'Unable to preview the map. Check the source settings and try again.', 'field-observation-showcase' ) )
						);
					}
				} )
			);
		},
		save: function () {
			return null;
		}
	} );
} )( window.wp.blocks, window.wp.element, window.wp.components, window.wp.blockEditor, window.wp.serverSideRender, window.wp.i18n );
