import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "パルデア ドオーex" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 280,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "パルデア ウパー" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ポイズンサークル" },
			damage: 60,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "ギガインパクト" },
			damage: 220,
			cost: ["Darkness", "Darkness", "Colorless"],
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
				cardmarket: 801317,
				tcgplayer: 630228,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [980],
}

export default card
