import { Card } from "../../../interfaces"
import Set from "../BGS"

const card: Card = {
	set: Set,
	name: { ja: "バニリッチ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "雪山に 生息する ポケモン。 大昔 氷河期の ときに 南の 土地に 移動してきた。" },
	stage: "Stage1",
	evolveFrom: { ja: "バニプッチ" },

	attacks: [
		{
			name: { ja: "トリプルスピン" },
			damage: "20×",
			cost: ["Water"],
			effect: { ja: "コインを3回投げ、オモテの数×20ダメージ。" },
		},
		{
			name: { ja: "こおりのいぶき" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604903,
				cardmarket: 569313,
			},
		},
	],
	rarity: "None",
	dexId: [583],
}

export default card
