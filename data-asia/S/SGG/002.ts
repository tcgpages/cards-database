import { Card } from "../../../interfaces"
import Set from "../SGG"

const card: Card = {
	set: Set,
	name: { ja: "ゲンガーVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 320,
	types: ["Darkness"],
	stage: "VMAX",
	evolveFrom: { ja: "ゲンガーV" },

	attacks: [
		{
			name: { ja: "パニックフィアー" },
			damage: "60×",
			cost: ["Darkness", "Darkness"],
			effect: { ja: "相手の場の「ポケモンV・GX」の数×60ダメージ。" },
		},
		{
			name: { ja: "キョダイマルノミ" },
			damage: 250,
			cost: ["Darkness", "Darkness", "Darkness"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564239,
				tcgplayer: 593913,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [94],
}

export default card
