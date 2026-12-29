import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ギラティナ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "暴れ者 ゆえ 追い出されたが 破れた世界と 言われる 場所で 静かに 元の世界を 見ていた。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ひかりをのみこむ" },
			effect: { ja: "このポケモンがいるかぎり、おたがいの場のBREAK進化ポケモンの特性は、すべてなくなる(引きついだ特性も含む)。" },
		},
	],

	attacks: [
		{
			name: { ja: "シャドークロー" },
			damage: 110,
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602188,
				cardmarket: 554138,
			},
		},
	],
	rarity: "Promo",
	dexId: [487],
}

export default card
