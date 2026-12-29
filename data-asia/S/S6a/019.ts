import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "ミズゴロウ",
		'zh-tw': "水躍魚"
	},

	illustrator: "KIYOTAKA OSHIYAMA",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: {
		ja: "頭の ヒレで 水の 流れを 感じて まわりの 様子を 知る。 岩を 持ち上げる 力持ち。",
		'zh-tw': "會用頭上的鰭感知水流，藉此了解周圍的狀況。是個能舉起岩石的大力士。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "どろかけ",
			'zh-tw': "擲泥"
		},

		damage: 20,
		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "やんちゃげり",
			'zh-tw': "調皮踢"
		},

		damage: 30,
		cost: ["Water", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570482 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [258]
}

export default card