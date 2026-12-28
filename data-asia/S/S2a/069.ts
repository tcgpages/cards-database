import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ルミナスメイズの森" },
	illustrator: "aky CG Works",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、自分の番ごとに1回、自分のポケモンのワザでコインを投げたとき、そのコインの結果をすべてなくし、はじめからコインを投げなおしてよい。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570343 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
