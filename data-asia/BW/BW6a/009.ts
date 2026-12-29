import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "エルフーン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "つむじかぜと ともに 現われて 家の 中の 家具を 動かしたり 綿を 残す いたずらをする。" },
	stage: "Stage1",
	evolveFrom: { ja: "モンメン" },

	attacks: [
		{
			name: { ja: "ふんわりタッチ" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。次の自分の番、このワザでバトル場に出したポケモンが使うワザの、バトルポケモンへのダメージは「+40」される。" },
		},
		{
			name: { ja: "しびれごな" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568545,
				tcgplayer: 601610,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568545,
				tcgplayer: 601610,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [547],
}

export default card
