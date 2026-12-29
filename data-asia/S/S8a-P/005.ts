import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "わるいギャラドス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "深海に生息しているので滅多に見かけることがなかったが、ついに浅瀬に姿を現した。" },
	stage: "Stage1",
	evolveFrom: { ja: "コイキング" },
	level: "31",

	attacks: [
		{
			name: { ja: "れいとうビーム" },
			damage: 30,
			cost: ["Water", "Water", "Water"],
			effect: { ja: "コインを投げて「おもて」なら、相手を「マヒ」状態にする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594621 },
		},
	],
	rarity: "Classic Collection",
	dexId: [130],

	abilities: [
		{
			type: "Pokemon Power",
			name: { ja: "ファイナルビーム" },
			effect: {
				ja: "この力は、このカードが相手のワザによって「きぜつ」する時、1度だけ使える。コインを投げて「おもて」なら、このカードを「きぜつ」させたポケモンに、このカードについている「水」エネルギーの数×20のダメージ。このカードが「ねむり・マヒ・こんらん」状態のまま「きぜつ」する時、この力は使えない。",
			},
		},
	],
}

export default card
