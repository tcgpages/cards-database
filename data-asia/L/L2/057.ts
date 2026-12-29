import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ドードリオ" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "3ばいの じょうほうを あつめて こうどな さくせんを ねる。 たまに かんがえすぎて うごけなくなる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドードー" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "にげるサポート" },
			effect: { ja: "このポケモンがベンチにいるかぎり、自分のバトルポケモンの「にげるエネルギー」は、2個ぶん少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "れんぞくつつき" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテ×20ダメージを追加。" },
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
				cardmarket: 669059,
				tcgplayer: 608851,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669059 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669059,
				tcgplayer: 608932,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669059 },
		},
	],
	rarity: "Rare",
	dexId: [85],
}

export default card
