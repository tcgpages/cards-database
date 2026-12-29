import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "モンジャラ" },
	illustrator: "OOYAMA",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "動くものに ツルを 絡める。 ツルは 微妙に 揺れているので 絡みつかれると くすぐったい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたきつける" },
			damage: "30×",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
		{
			name: { ja: "メガドレイン" },
			damage: 40,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562560,
				tcgplayer: 603313,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562560 },
		},
	],
	rarity: "Common",
	dexId: [114],
}

export default card
