import { Card } from "../../../interfaces"
import Set from "../SMD"

const card: Card = {
	set: Set,
	name: { ja: "サトシのピカチュウGX" },
	illustrator: "Nakano Satoshi",
	category: "Pokemon",
	hp: 170,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "GX",

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "20+",
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージ追加。" },
		},
		{
			name: { ja: "エレキボール" },
			damage: 100,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
		{
			name: { ja: "10まんボルトGX" },
			damage: 200,
			cost: ["Lightning", "Lightning", "Lightning"],
			effect: { ja: "このポケモンについているエネルギーを、すべてトラッシュする。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 561346,
				tcgplayer: 598634,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [25],
}

export default card
