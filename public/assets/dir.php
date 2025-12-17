<?php
	
	include "class.function.php";

	define ("B2WF_PATH","../../");
	define ("BWF_PATH","../");

	define('_dir_header', 'public/main_header.php');
	define('_dir_footer', 'public/main_footer.php');

	define('_header', 'main_header.php');
	define('_footer', 'main_footer.php');

	define('domain','https://saas-edje-website-uktcp.ondigitalocean.app/');
	define('pub','');
	define('pvt_img_path','theme/images/inc/');
	define('pub_img_path','theme/images/general/');

	define('aboutSAaS','about-us');
	define('businessDevConsultingSAaS','customer-engagement-automation');
	define('businessAnalyConsultingSAaS','business-development-workbook');
	define('salesAIoptimizationSAaS','sales-ai-optimization');
	define('saasAIconsultationSAaS','empowering-future-saas-and-ai-innovators');
	define('saasAIacSAaS','booking-meetings-as-a-service');
	define('saasAIsaSAaS','tech-sales-academy-and-job-consulting');
	define('saasAIccSAaS','techpreneurship-consulting');

	define('contactSAaS','contact-us');
	define('pricingSAaS','pricing');
	define('teamSAaS','team');
	define('supportcenterSAaS','knowledge-base');
	define('reviewsSAaS','reviews');
	define('howitWorksSAaS','how-it-works');
	define('privacypolicySAaS','privacy-policy');
	define('termsSAaS','terms-of-service');
	

	//define('signupSAaS','https://joinus.saasedge.com');
	define('signupSAaS','https://wa.me/16478041399');
	define('whatsappSAaS','https://wa.me/16478041399');
	define('calendrySAaS','https://calendly.com/saasedje/smbs-profitability-calls');

	define('copyright','SAaS EDJE');
	define('copyright_year',date('Y'));

	#--------end of constant

	$device_ui = mediaQuery();

	$favicon = "fav-icon.png";
	$logo = "logo.png";
	$contact_CA = "contact-ca.jpg";
	$contact_NG = "contact-ngn.jpg";
	$contact = "contact.jpg";
	$pfM = "pfm.jpg";
	$pfW = "pfw.jpg";
	$logo_container = ($device_ui == 1) ? 'cs-width-100 cs-height-120' : 'cs-width-150 cs-height-180';

?>
