import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ゾロアーク" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "いっぺんに 大勢の 人を 化かす 力を 持つ。 幻の 景色を 見せて 住処を 守る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゾロア" },

	attacks: [
		{
			name: { ja: "おいつめる" },
			damage: 30,
			cost: ["Darkness"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "ナイトクロー" },
			damage: 100,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564528,
				tcgplayer: 603116,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564528,
				tcgplayer: 603116,
			},
		},
	],
	rarity: "Rare",
	dexId: [571],
}

export default card
