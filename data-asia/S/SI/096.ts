import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "キバニア",
		'zh-tw': "利牙魚"
	},

	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ぶつかる",
			'zh-tw': "衝撞"
		},

		damage: 10,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ひれカッター",
			'zh-tw': "鰭快刀"
		},

		damage: 20,
		cost: ["Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "丈夫なアゴと キバは 木造の 船 なら 簡単に 噛み砕く。 エサを巡り バスラオと 争う。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587806,
				tcgplayer: 595633,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [318]
}

export default card