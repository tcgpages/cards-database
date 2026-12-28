import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "ポッチャマ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "歩くのは 苦手で こけたりするが ポッチャマの プライドは 高く 気にせず 堂々と 胸を はる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あまえる" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンが使うワザのダメージは「-20」される。" },
		},
		{
			name: { ja: "つつく" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567604,
				tcgplayer: 602855,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [393],
}

export default card
