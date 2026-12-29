import { Card } from "../../../interfaces"
import Set from "../PBG"

const card: Card = {
	set: Set,
	name: { ja: "ギラティナ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "暴れ者 ゆえ 追い出されたが 破れた世界と 言われる 場所で 静かに 元の世界を 見ていた。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたりめ" },
			damage: "50+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが特殊状態なら、50ダメージを追加。" },
		},
		{
			name: { ja: "シャドークロー" },
			damage: 90,
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 604984,
				cardmarket: 567976,
			},
		},
	],
	rarity: "None",
	dexId: [487],
}

export default card
