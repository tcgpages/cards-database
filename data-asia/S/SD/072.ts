import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ダイオウドウ" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 190,
	types: ["Metal"],

	description: { ja: "群れを つくって 暮らしている。 鼻の 握力は 大岩も 粉々に 砕くほど 強い。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゾウドウ" },

	attacks: [
		{
			name: { ja: "ディグドレイン" },
			damage: 60,
			cost: ["Metal", "Metal"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "ごうわんノーズ" },
			damage: 220,
			cost: ["Metal", "Metal", "Metal"],
			effect: { ja: "このポケモンにダメカンが8個以上のっているなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482054,
				tcgplayer: 594979,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [879],
}

export default card
