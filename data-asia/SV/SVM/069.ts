import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ドクロッグ" },
	illustrator: "Yuya Oka",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "柔らかい 体で 相手の 攻撃を かわしながら ふところに 飛び込み 毒の トゲを 突き刺す。" },
	stage: "Stage1",
	evolveFrom: { ja: "グレッグル" },

	attacks: [
		{
			name: { ja: "つきさす" },
			damage: 30,
			cost: ["Fighting"],
		},
		{
			name: { ja: "こぶしのトゲ" },
			damage: 60,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801312,
				tcgplayer: 630223,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [454],
}

export default card
