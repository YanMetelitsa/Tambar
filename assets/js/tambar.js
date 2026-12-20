'use strict';

/** Toggles WordPress admin bar state. */
function tambarToggle () {
	document.body.classList.toggle( 'tambar-hidden' );

	const isHidden = document.body.classList.contains( 'tambar-hidden' ) ? 1 : 0;

	document.cookie = `tambar-is-hidden=${isHidden};max-age=${10*3600*24};path=/;`;
}

/** Checks Query Monitor alerts. */
window.addEventListener( 'load', e => {
	if ( typeof QueryMonitorData !== 'object' ) {
		return;
	}

	const tambarSwitcher    = document.querySelector( '#tambar-switcher' );
	let   tambarQMhasAlerts = false;

	if ( QueryMonitorData?.menu?.sub?.php_errors?.warning_count ) {
		tambarQMhasAlerts = true;

		document.body.classList.remove( 'tambar-hidden' );
	}

	if ( QueryMonitorData?.data?.php_errors?.data?.errors ) {
		tambarQMhasAlerts = true;

		for ( const [ code, item ] of Object.entries( QueryMonitorData.data.php_errors.data.errors ) ) {
			if ( item.suppressed && true !== item.suppressed ) {
				document.body.classList.remove( 'tambar-hidden' );
				break;
			}
		}
	}

	if ( QueryMonitorData?.data?.doing_it_wrong?.data?.actions ) {
		tambarQMhasAlerts = true;

		document.body.classList.remove( 'tambar-hidden' );
	}

	if ( tambarSwitcher && tambarQMhasAlerts ) {
		tambarSwitcher.classList.add( 'has-alert' );
	}
});

/** Provides shortcut control. */
window.addEventListener( 'keydown', e => {
	if ( e.shiftKey && [ 'ArrowUp', 'ArrowDown' ].includes( e.key ) ) {
		tambarToggle();
	}
});