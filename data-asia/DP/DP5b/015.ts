import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "マンムー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "こおりで できた りっぱな キバ。 ひょうがきが おわり あたたかく なったため かずが へってしまった。" },
	stage: "Stage2",
	evolveFrom: { ja: "イノムー" },
	level: 54,

	attacks: [
		{
			name: { ja: "こおりのキバ" },
			damage: 40,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにし、相手のエネルギーを1個トラッシュ。" },
		},
		{
			name: { ja: "つきすすむ" },
			damage: "60+",
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、40ダメージを追加し、相手のベンチポケモン1匹にも、40ダメージを与えてよい。その場合、自分にも40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+40" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698347,
				tcgplayer: 606982,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698347,
				tcgplayer: 606982,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [473],
}

export default card
