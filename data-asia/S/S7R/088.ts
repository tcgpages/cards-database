import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,
	name: { ja: "トイキャッチャー" },
	illustrator: "sadaji",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手のベンチの残りHPが「50」以下のポケモンを1匹選び、バトルポケモンと入れ替える。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569500 },
		},
	],
	regulationMark: "E",
	rarity: "Secret Rare",
}

export default card
