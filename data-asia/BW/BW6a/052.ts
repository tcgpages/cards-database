import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ケンホロウ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "頭の 飾りを 揺らして いかく してくる オスだが 飛ぶのは メスよりも へただ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハトーボー" },

	attacks: [
		{
			name: { ja: "つばさではじく" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "エアスラッシュ" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568748,
				tcgplayer: 601606,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568748,
				tcgplayer: 601606,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [521],
}

export default card
