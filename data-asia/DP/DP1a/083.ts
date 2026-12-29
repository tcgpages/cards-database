import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "レアコイル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "3びきの コイルが じりょくで れんけつした ポケモン。レアコイルが ふえると じきあらしが おこる。" },
	stage: "Stage1",
	evolveFrom: { ja: "コイル" },
	level: 35,

	attacks: [
		{
			name: { ja: "トライアタック" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×20ダメージ。" },
		},
		{
			name: { ja: "じりょくこうせん" },
			damage: 40,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: {
				ja: "のぞむなら、ダメージを与える前に、エネルギーがついている相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替えてよい（新しく出てきたポケモンにダメージを与える）。",
			},
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [82],
}

export default card
