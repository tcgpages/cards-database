import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "利牙魚"
	},

	illustrator: "NC Empire",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],

	description: {
		'zh-tw': "結實的下巴和牙齒能夠輕易地咬碎木造的船隻。與野蠻鱸魚互相爭奪著食物。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			'zh-tw': "咬住"
		},

		damage: 10,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "キバニア" },
	illustrator: "NC Empire",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],

	description: { ja: "丈夫なアゴと キバは 木造の 船 なら 簡単に 噛み砕く。 エサを巡り バスラオと 争う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564216,
				tcgplayer: 596211,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [318],
}

export const localized = { ja }
export default card