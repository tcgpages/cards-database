import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ペルシアン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "しなやかな きんにくの おかげで あしおとひとつ たてずに あるける。 えものを かるときは いっしゅん。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニャース" },

	attacks: [
		{
			name: { ja: "ツメをとぐ" },
			cost: ["Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数ぶんのカードを、相手の手札からオモテを見ないでトラッシュ。" },
		},
		{
			name: { ja: "ふいうち" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンに悪エネルギーがついているなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670047,
				tcgplayer: 608289,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670047 },
		},
	],
	rarity: "Rare",
	dexId: [53],
}

export default card
