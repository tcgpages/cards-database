import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラル ヤドキングVMAX",
		'zh-tw': "伽勒爾 呆呆王VMAX"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 320,
	types: ["Darkness"],
	stage: "VMAX",

	attacks: [{
		name: {
			ja: "ダイゲキドク",
			'zh-tw': "極巨劇毒"
		},

		effect: {
			ja: "相手のバトルポケモンをどくにする。このどくでのせるダメカンの数は12個になる。",
			'zh-tw': "將對手的戰鬥寶可夢【中毒】。因這個【中毒】而放置的傷害指示物的數量改為12個。"
		},

		damage: 10,
		cost: ["Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	evolveFrom: { ja: "ガラル ヤドキングV" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587969,
				tcgplayer: 595828,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [199]
}

export default card