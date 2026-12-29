import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "オノンド",
		'zh-tw': "斧牙龍"
	},

	illustrator: "Hataya",
	category: "Pokemon",
	hp: 100,
	types: ["Dragon"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "するどいキバ",
			'zh-tw': "銳利之牙"
		},

		damage: 30,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ドラゴンクロー",
			'zh-tw': "龍爪"
		},

		damage: 60,
		cost: ["Fighting", "Metal"]
	}],

	retreat: 2,
	regulationMark: "F",
	description: { ja: "キバは 折れると 二度と 生えない。 戦いが 終わると 河原の 岩で 丁寧に 研ぐ。" },
	evolveFrom: { ja: "キバゴ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588028,
				tcgplayer: 595905,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595906 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [611]
}

export default card