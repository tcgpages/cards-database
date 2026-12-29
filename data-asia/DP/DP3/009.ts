import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ワタッコ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "きせつふうに ながされて せかいを いっしゅうしてしまう。 とちゅうで わたほうしを ばらまく。" },
	stage: "Stage2",
	evolveFrom: { ja: "ポポッコ" },
	level: 42,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "わたほうし" },
			effect: { ja: "このポケモンが、相手のワザによるダメージを受けるとき、このポケモンの持ち主はコインを1回投げる。オモテなら、このポケモンはそのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "わたくさパンチ" },
			cost: ["Grass", "Grass"],
			effect: { ja: "コインを2回投げ、オモテ×30ダメージを、相手のポケモン1匹に与える。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698777,
				tcgplayer: 605926,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698777,
				tcgplayer: 605926,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [189],
}

export default card
