import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "カビゴンVMAX" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 340,
	types: ["Colorless"],
	stage: "VMAX",
	evolveFrom: { ja: "カビゴンV" },

	attacks: [
		{
			name: { ja: "キョダイフォール" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモンの数×30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568500 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare VMAX",
	dexId: [143],
}

export default card
