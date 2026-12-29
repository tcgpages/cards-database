import { Card } from "../../../interfaces"
import Set from "../SVOD"

const card: Card = {
	set: Set,
	name: { ja: "ダイゴのヤジロン" },
	illustrator: "Tonji Matsuno",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "古代 遺跡で 発見された。  回転 しながら 移動。 夜  眠る ときも 一本足だ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しょうしゅうサイン" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンの「ダイゴのポケモン」を2枚まで選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "ねんどうだん" },
			damage: 20,
			cost: ["Psychic"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 812456,
				tcgplayer: 619274,
			},
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [343],
}

export default card
