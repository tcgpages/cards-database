import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "マグカルゴ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "体は いつも 波打っていて 溶岩のように 熱い。 ときどき 殻から 火の粉が漏れる。" },
	stage: "Stage1",
	evolveFrom: { ja: "マグマッグ" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Ω（オメガ）バリア" },
			effect: { ja: "このポケモンは、相手が使うトレーナーズの効果を受けない。（ポケモンのどうぐ・スタジアムはのぞく。）" },
		},
	],

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 30,
			cost: ["Fire", "Colorless"],
		},
		{
			name: { ja: "ふくつのほのお" },
			damage: "60+",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが「ポケモンEX」なら、60ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563850,
				tcgplayer: 603676,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563850,
				tcgplayer: 603676,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [219],
}

export default card
