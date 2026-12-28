import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "サンダー" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "雲の 上から 巨大な 稲妻を 落としながら 現れる 伝説の とりポケモンである。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ハリケーンコール" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数ぶんまで、自分の山札にある雷エネルギーを、自分の「ポケモンGX・EX」1匹につける。そして山札を切る。" },
		},
		{
			name: { ja: "てんくうのツメ" },
			damage: 100,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598382,
				cardmarket: 470084,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [145],
}

export default card
