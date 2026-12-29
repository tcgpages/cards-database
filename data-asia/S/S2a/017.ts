import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "マルヤクデVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 320,
	types: ["Fire"],
	stage: "VMAX",
	evolveFrom: { ja: "マルヤクデV" },

	attacks: [
		{
			name: { ja: "キョダイヒャッカ" },
			damage: "40+",
			cost: ["Colorless", "Colorless"],
			effect: {
				ja: "このポケモンについている炎エネルギーの数×40ダメージ追加。のぞむなら、ダメージを与えたあとに、自分のトラッシュから炎エネルギーを1枚選び、このポケモンにつける。",
			},
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570290 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare VMAX",
	dexId: [851],
}

export default card
