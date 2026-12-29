import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "オムスター" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "オムナイト" },
	level: 55,

	attacks: [
		{
			name: { ja: "タイムスパイラル" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手の「進化ポケモン」1匹を、1進化ぶん退化させる。退化のためにはがした「ポケモンのカード」は、相手の山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "げんしのしょくしゅ" },
			damage: "30+",
			cost: ["Water", "Colorless"],
			effect: { ja: "自分のトラッシュの「かいの化石」「こうらの化石」「ひみつのコハク」の枚数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676156,
				tcgplayer: 607701,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676156 },
		},
	],
	rarity: "Rare",
	dexId: [139],
}

export default card
