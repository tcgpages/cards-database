import { Card } from "../../../interfaces";
import Set from "../SV2a";

const card: Card = {
	set: Set,
	name: {
		ja: "安全ゴーグル",
		'zh-tw': "安全護目鏡",
		th: "แว่นนิรภัย",
		id: "Kacamata Keselamatan",
	},

	illustrator: "Toyste Beach",
	category: "Trainer",

	effect: {
		ja: "このカードをつけているたねポケモンの弱点は、すべてなくなる。",
		'zh-tw': "附有這張卡的【基礎】寶可夢的弱點全部消除。",
		th: "จุดอ่อนของโปเกมอน[พื้นฐาน]ที่ติดการ์ดนี้อยู่ ทั้งหมดจะหายไป",
		id: "Pokémon Basic yang mengenakan kartu ini menjadi tidak memiliki Kelemahan.",
	},

	variants: [
		{
			languages: ["ja"],
			type: "normal",
			thirdParty: {
				tcgplayer: 566502,
				cardmarket: 719610,
			},
		},
		{
			languages: ["ko", "zh-tw", "id", "th", "zh-cn"],
			type: "normal",
			thirdParty: {
				cardmarket: 719610,
			},
		},
		{
			languages: ["ja"],
			type: "reverse",
			foil: "pokeball",
			thirdParty: {
				tcgplayer: 566697,
				cardmarket: 837534,
			},
		},
		{
			languages: ["ko", "zh-tw", "id", "th", "zh-cn"],
			type: "reverse",
			foil: "pokeball",
			thirdParty: {
				cardmarket: 837534,
			},
		},
		{
			languages: ["ja"],
			type: "reverse",
			foil: "masterball",
			thirdParty: {
				tcgplayer: 566850,
				cardmarket: 837535,
			},
		},
		{
			languages: ["ko", "zh-tw", "id", "th", "zh-cn"],
			type: "reverse",
			foil: "masterball",
			thirdParty: {
				cardmarket: 837535,
			},
		},
	],

	trainerType: "Tool",
	regulationMark: "G",
	rarity: "Uncommon",
};

export default card;
