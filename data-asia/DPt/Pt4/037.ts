import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "コリンク" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],
	stage: "Basic",
	level: 11,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "バリアスター" },
			effect: { ja: "このポケモンにエネルギーがついているなら、このポケモンの弱点は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "しっぺがえし" },
			damage: "10+",
			cost: ["Lightning"],
			effect: { ja: "相手のサイドの枚数が1枚なら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676170,
				tcgplayer: 607720,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676170 },
		},
	],
	rarity: "Common",
	dexId: [403],
}

export default card
