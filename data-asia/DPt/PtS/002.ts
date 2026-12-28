import { Card } from "../../../interfaces"
import Set from "../PtS"

const card: Card = {
	set: Set,
	name: { ja: "メガヤンマ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "はばたいたときの しょうげきはで あいての からだの うちがわに ちめいてきな ダメージを あたえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤンヤンマ" },
	level: 42,

	attacks: [
		{
			name: { ja: "ちょうおんぱ" },
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
		{
			name: { ja: "エアスラッシュ" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 676442,
				tcgplayer: 607938,
			},
		},
	],
	rarity: "None",
	dexId: [469],
}

export default card
