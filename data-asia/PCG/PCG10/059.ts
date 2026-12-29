import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ノクタス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "サボネア" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ポイズンストラクチャー" },
			effect: {
				ja: "このパワーは、場に「カゲツのスタジアム」があるなら、自分の番に1回使うことができる。相手のバトルポケモンを1匹選び、どくにする。このポケモンが特殊状態なら、このパワーを使うことはできない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ミサイルばり" },
			damage: "20×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 765734,
				tcgplayer: 609298,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765734 },
		},
	],
	rarity: "Uncommon",
	dexId: [332],
}

export default card
