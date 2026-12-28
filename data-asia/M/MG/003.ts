import { Card } from "../../../interfaces"
import Set from "../MG"

const card: Card = {
	set: Set,
	name: { ja: "メガオーダイルex" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 370,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "アリゲイツ" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "キラークランチ" },
			damage: "200+",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンにダメカンがのっているなら、200ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 732889 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [160],
}

export default card
