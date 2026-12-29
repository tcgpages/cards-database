import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ドンメル" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "１２００度の マグマを 体内に ためこんでいる。 炎の 技を 使うと コブは 小さく しぼむ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かえんほうしゃ" },
			damage: 60,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568408,
				tcgplayer: 601621,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568408,
				tcgplayer: 601621,
			},
		},
	],
	rarity: "Common",
	dexId: [322],
}

export default card
