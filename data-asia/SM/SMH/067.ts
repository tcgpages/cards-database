import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ヤミカラス" },
	illustrator: "match",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "不吉の 証と 嫌われるが 仲良しの トレーナーには キラキラ 光るものを プレゼントするよ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "くろいまなざし" },
			damage: 10,
			cost: ["Darkness"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564945,
				tcgplayer: 599283,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [198],
}

export default card
