import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "チルタリス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "チルット" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "シンクロニシティー" },
			effect: { ja: "場に「ゲンジのスタジアム」があるなら、ポケモンチェックのたび、このポケモンのダメージカウンターを1個とりのぞく。" },
		},
	],

	attacks: [
		{
			name: { ja: "おどろかす" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手の手札から、オモテを見ないでカードを1枚選び出し、そのカードを見る。その後、そのカードを相手の山札にもどし、その山札を切る。" },
		},
		{
			name: { ja: "かぜおこし" },
			damage: 50,
			cost: ["Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }, { type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765752 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765752 },
		},
	],
	rarity: "Rare",
	dexId: [334],
}

export default card
