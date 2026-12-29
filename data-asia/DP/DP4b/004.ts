import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "リーフィア" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "しょくぶつのように こうごうせいを するため リーフィアの まわりは すんだ くうきに つつまれている。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	level: 42,

	attacks: [
		{
			name: { ja: "しばりつける" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
		{
			name: { ja: "リーフガード" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージは、「-20」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698594,
				tcgplayer: 606850,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698594,
				tcgplayer: 606850,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [470],
}

export default card
