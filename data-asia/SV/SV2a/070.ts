import { Card } from "../../../interfaces";
import Set from "../SV2a";

const card: Card = {
	set: Set,
	name: {
		ja: "ウツドン",
		'zh-tw': "口呆花",
		th: "อุซึดง",
		id: "Weepinbell",
	},

	illustrator: "Jerky",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: {
		ja: "まず 毒の粉を 吐き 相手の 動きを 止めてしまってから 溶解液で とどめを 刺す。",
		'zh-tw': "會先吐出有毒的粉末， 讓對手停止行動後， 再用溶解液解決對手。",
		th: "ก่อนอื่นจะพ่นผงพิษหยุดการเคลื่อนไหวของฝ่ายตรงข้ามไว้ก่อน แล้วปิดท้ายด้วยของเหลวทำละลาย",
		id: "Weepinbell terlebih dahulu menyemburkan bubuk beracun untuk menghentikan gerakan lawan, lalu menghabisinya menggunakan cairan pelebur.",
	},

	stage: "Stage1",

	attacks: [
		{
			name: {
				ja: "いあいぎり",
				'zh-tw': "居合斬",
				th: "ตัด",
				id: "Potongan Iai",
			},
			damage: 30,
			cost: ["Grass"],
		},
		{
			name: {
				ja: "しるをとばす",
				'zh-tw': "噴汁",
				th: "ฉีดพ่นน้ำ",
				id: "Menyemprotkan Getah",
			},
			damage: 50,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "x2" }],
	resistances: [],

	variants: [
		{
			languages: ["ja"],
			type: "normal",
			thirdParty: {
				tcgplayer: 566415,
				cardmarket: 719512,
			},
		},
		{
			languages: ["ko", "zh-tw", "id", "th", "zh-cn"],
			type: "normal",
			thirdParty: {
				cardmarket: 719512,
			},
		},
		{
			languages: ["ja"],
			type: "reverse",
			foil: "pokeball",
			thirdParty: {
				tcgplayer: 566615,
				cardmarket: 837356,
			},
		},
		{
			languages: ["ko", "zh-tw", "id", "th", "zh-cn"],
			type: "reverse",
			foil: "pokeball",
			thirdParty: {
				cardmarket: 837356,
			},
		},
		{
			languages: ["ja"],
			type: "reverse",
			foil: "masterball",
			thirdParty: {
				tcgplayer: 566768,
				cardmarket: 837357,
			},
		},
		{
			languages: ["ko", "zh-tw", "id", "th", "zh-cn"],
			type: "reverse",
			foil: "masterball",
			thirdParty: {
				cardmarket: 837357,
			},
		},
	],

	evolveFrom: {
		ja: "マダツボミ",
	},

	retreat: 2,
	regulationMark: "G",
	rarity: "Common",
	dexId: [70],
};

export default card;
