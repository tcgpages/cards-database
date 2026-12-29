import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "レックウザ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "はるか 上空の オゾン層の 中を 飛んでいるため 最近まで 姿を 見た 者は いなかった。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アメイジングバースト" },
			damage: "80×",
			cost: ["Grass", "Lightning", "Fighting"],
			effect: { ja: "このポケモンについている基本エネルギーをすべてトラッシュし、トラッシュした基本エネルギーのタイプの数×80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571965 },
		},
	],
	regulationMark: "D",
	rarity: "Amazing Rare",
	dexId: [384],
}

export default card
