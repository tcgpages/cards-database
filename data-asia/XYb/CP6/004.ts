import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "トランセル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "硬い カラに 包まれているが 中身は やわらかいので 強い 攻撃には 耐えられない。" },
	stage: "Stage1",
	evolveFrom: { ja: "キャタピー" },
	level: 21,

	attacks: [
		{
			name: { ja: "かたまる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-40」される。" },
		},
		{
			name: { ja: "しびれごな" },
			damage: 20,
			cost: ["Grass", "Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562460,
				tcgplayer: 606125,
			},
		},
	],
	rarity: "Common",
	dexId: [11],
}

export default card
