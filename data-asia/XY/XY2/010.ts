import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "マラカッチ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "アップテンポの 踊りと 音で 花の タネを ねらう 天敵の とりポケモンを 追い払うのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エキサイトシェイク" },
			cost: ["Grass"],
			effect: { ja: "次の自分の番、このポケモンが「チクチクニードル」で投げるコインの数は6回になる。" },
		},
		{
			name: { ja: "チクチクニードル" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564313,
				tcgplayer: 603376,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564313 },
		},
	],
	rarity: "Common",
	dexId: [556],
}

export default card
