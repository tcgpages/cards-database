import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ポポッコ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "きおんが たかくなると はなひらく。 そらに うかんで ひざしを いっぱい あびようとする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ハネッコ" },
	level: 20,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "わたふうせん" },
			effect: { ja: "このポケモンに草エネルギーがついているなら、このポケモンが受ける、相手の「進化ポケモン」のワザによるダメージは、「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "とんぼがえり" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "自分を自分のベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698776,
				tcgplayer: 605975,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698776,
				tcgplayer: 605975,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [188],
}

export default card
