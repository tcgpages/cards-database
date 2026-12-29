import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "チラチーノ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "塵ひとつ 許せない 潔癖。  体から 染み出る 油を  巣に 塗りつけ コーティングする。" },
	stage: "Stage1",
	evolveFrom: { ja: "チラーミィ" },

	attacks: [
		{
			name: { ja: "ビンタ" },
			damage: 40,
			cost: ["Colorless"],
		},
		{
			name: { ja: "トリプルアクセル" },
			damage: "50×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744989,
				tcgplayer: 589031,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [573],
}

export default card
