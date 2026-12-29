import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ハリテヤマ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "からだの おおきな ポケモンたちと ちからくらべをすることが だいすき。 はりてで トラックを ふっとばす。" },
	stage: "Stage1",
	evolveFrom: { ja: "マクノシタ" },
	level: 38,

	attacks: [
		{
			name: { ja: "はりていっぱつ" },
			damage: "20+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加。" },
		},
		{
			name: { ja: "きあいなげ" },
			damage: 50,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "相手の残りHPが、自分の残りHPより多いなら、このワザのダメージは「80」になる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+30" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698701,
				tcgplayer: 606761,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698701,
				tcgplayer: 606761,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [297],
}

export default card
