import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "オーロンゲ" },
	illustrator: "Nisota Niso",
	category: "Pokemon",
	hp: 170,
	types: ["Psychic"],

	description: { ja: "森の 奥深くに 暮らしている。 立派に 進化しても くだらない 悪さと 悪戯は やめないのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ギモー" },

	attacks: [
		{
			name: { ja: "かげむすび" },
			damage: "50×",
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンのにげるためのエネルギーの数×50ダメージ。" },
		},
		{
			name: { ja: "メガトンパンチ" },
			damage: 120,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801301,
				tcgplayer: 630212,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [861],
}

export default card
