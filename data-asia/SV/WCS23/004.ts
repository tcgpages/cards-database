import { Card } from "../../../interfaces"
import Set from "../WCS23"

const card: Card = {
	set: Set,
	name: { ja: "パモット" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "群れが 襲われたときは 電撃を 駆使した 格闘技で 真っ先に 戦いを 挑み 敵を 倒す。" },
	stage: "Stage1",
	evolveFrom: { ja: "パモ" },

	attacks: [
		{
			name: { ja: "バチバチ" },
			damage: 20,
			cost: ["Lightning"],
		},
		{
			name: { ja: "エレキバレット" },
			damage: 50,
			cost: ["Lightning", "Lightning"],
			effect: { ja: "相手のベンチポケモン1匹にも、30ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 723873,
				tcgplayer: 593328,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [922],
}

export default card
