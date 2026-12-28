import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ラプラスVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 320,
	types: ["Water"],
	stage: "VMAX",
	evolveFrom: { ja: "ラプラスV" },

	attacks: [
		{
			name: { ja: "キョダイポンプ" },
			damage: "90+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーの数×30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568528 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare VMAX",
	dexId: [131],
}

export default card
