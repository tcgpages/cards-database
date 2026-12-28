import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "サトシのピカチュウ" },
	illustrator: "2017 Pikachu Project",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "相棒の トレーナーの 帽子を 被った ピカチュウ。 サイズが あっておらず 少し ブカブカだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "キミにきめた" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札にあるポケモンを1枚、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "10まんボルト" },
			damage: 100,
			cost: ["Lightning", "Lightning", "Lightning"],
			effect: { ja: "このポケモンについているエネルギーを、すべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598163,
				cardmarket: 468804,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [25],
}

export default card
