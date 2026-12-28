import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "モクロー" },
	illustrator: "Hideki Ishikawa",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "一切 音を 立てず 滑空し 敵に 急接近。 気づかぬ間に 強烈な 蹴りを 浴びせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さけび" },
			cost: ["Colorless"],
			effect: { ja: "おたがいのバトルポケモンを、それぞれこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 470009 },
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [722],
}

export default card
