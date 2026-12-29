import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "ピクシー" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Fairy"],

	description: { ja: "１キロ先で 落ちた 針の 音も 聞き分ける 優れた 耳を 持つ。 静かな 山奥に 住んでいる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ピッピ" },

	attacks: [
		{
			name: { ja: "このゆびとまれ" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },
		},
		{
			name: { ja: "ムーンフォース" },
			damage: 30,
			cost: ["Fairy", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンが使うワザのダメージは「-30」される。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563071,
				tcgplayer: 605200,
			},
		},
	],
	rarity: "None",
	dexId: [36],
}

export default card
