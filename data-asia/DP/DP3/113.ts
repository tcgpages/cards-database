import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ミノマダム ゴミのミノ" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "ミノムッチから しんかしたとき ミノが からだの いちぶに なった。 いっしょう ミノを ぬぐことはない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミノムッチ ゴミのミノ" },
	level: 38,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ゴミのミノ" },
			effect: { ja: "このポケモンに「ポケモンのどうぐ」がついているなら、このポケモンがワザによって受けるダメージは、「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "アイアンタックル" },
			damage: 70,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "自分にも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698896 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698896,
				tcgplayer: 606001,
			},
		},
	],
	rarity: "Rare",
	dexId: [413],
}

export default card
