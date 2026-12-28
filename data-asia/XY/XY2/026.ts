import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "クレベース" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "凍りついた 体は 鋼鉄のように 硬い。 立ちふさがる ものを 巨体で 押しつぶし 移動する。" },
	stage: "Stage1",
	evolveFrom: { ja: "カチコール" },

	attacks: [
		{
			name: { ja: "フロストバリア" },
			damage: 40,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
		{
			name: { ja: "たたきこわす" },
			damage: 90,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "場に出ているスタジアムをトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564329,
				tcgplayer: 603326,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564329 },
		},
	],
	rarity: "Uncommon",
	dexId: [713],
}

export default card
