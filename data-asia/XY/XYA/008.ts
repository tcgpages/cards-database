import { Card } from "../../../interfaces"
import Set from "../XYA"

const card: Card = {
	set: Set,
	name: { ja: "ズルズキン" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "脱皮した 皮を ずりあげて ダメージを 減らしつつ キック！ とさかが 大きいほど 偉そうだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ズルッグ" },

	attacks: [
		{
			name: { ja: "おいつめる" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "ジェットヘッド" },
			damage: 80,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564288,
				tcgplayer: 605101,
			},
		},
	],
	rarity: "None",
	dexId: [560],
}

export default card
